class AppError(Exception):
    status_code = 400
    code = "app_error"
    message = "Nie udało się wykonać operacji."


class NotFoundError(AppError):
    status_code = 404


class ConflictError(AppError):
    status_code = 409


class GoalNotFoundError(NotFoundError):
    code = "goal_not_found"
    message = "Nie ma takiego celu."


class ActiveGoalLimitError(ConflictError):
    code = "active_goal_limit"
    message = "Masz już 3 aktywne cele. Zakończ albo zarchiwizuj jeden, żeby dodać nowy."
