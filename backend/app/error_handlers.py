from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.exceptions import AppError
from app.schemas import ErrorResponse

VALIDATION_MESSAGES = {
    "missing": "To pole jest wymagane.",
    "not_null": "To pole nie może być puste.",
    "string_too_short": "To pole nie może być puste.",
    "string_too_long": "Tekst jest za długi.",
    "string_pattern_mismatch": "Nieprawidłowy format.",
    "string_type": "To pole musi być tekstem.",
    "int_parsing": "To musi być liczba całkowita.",
    "date_parsing": "Nieprawidłowa data.",
    "date_from_datetime_parsing": "Nieprawidłowa data.",
    "enum": "Niedozwolona wartość.",
    "json_invalid": "Nieprawidłowy format JSON.",
}

HTTP_ERRORS = {
    404: ("not_found", "Nie ma takiego adresu."),
    405: ("method_not_allowed", "Ta operacja nie jest dostępna pod tym adresem."),
}


def error_response(
    status_code: int,
    code: str,
    message: str,
    fields: dict[str, str] | None = None,
    headers: dict[str, str] | None = None,
) -> JSONResponse:
    body = ErrorResponse(code=code, message=message, fields=fields or {})
    return JSONResponse(status_code=status_code, content=body.model_dump(), headers=headers)


async def app_error_handler(_request: Request, exc: AppError) -> JSONResponse:
    return error_response(exc.status_code, exc.code, exc.message)


async def validation_error_handler(
    _request: Request, exc: RequestValidationError
) -> JSONResponse:
    fields: dict[str, str] = {}
    for error in exc.errors():
        # loc to np. ("body", "title") albo ("path", "goal_id"): skąd przyszła wartość i jakie to pole.
        location, *path = error["loc"]
        name = "body" if error["type"] == "json_invalid" else ".".join(map(str, path)) or location
        fields.setdefault(name, VALIDATION_MESSAGES.get(error["type"], "Nieprawidłowa wartość."))
    return error_response(422, "validation_error", "Sprawdź poprawność danych.", fields)


async def http_error_handler(_request: Request, exc: StarletteHTTPException) -> JSONResponse:
    code, message = HTTP_ERRORS.get(exc.status_code, ("http_error", "Nieprawidłowe zapytanie."))
    return error_response(exc.status_code, code, message, headers=exc.headers)


async def unexpected_error_handler(_request: Request, _exc: Exception) -> JSONResponse:
    return error_response(500, "internal_error", "Coś poszło nie tak po stronie serwera.")


def register_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(AppError, app_error_handler)
    app.add_exception_handler(RequestValidationError, validation_error_handler)
    app.add_exception_handler(StarletteHTTPException, http_error_handler)
    app.add_exception_handler(Exception, unexpected_error_handler)


def error_responses(*status_codes: int) -> dict[int | str, dict[str, Any]]:
    # Opis możliwych błędów endpointu dla strony /docs.
    return {code: {"model": ErrorResponse} for code in status_codes}
