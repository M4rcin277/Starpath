# OrganizatorPomysłów

Aplikacja webowa do planowania pracy nad własnymi pomysłami. Pozwala zapisać pomysł, zamienić go w cel z krokami, rozplanować te kroki w ciągu dnia i śledzić postęp.

Projekt jest w trakcie budowy. Rozwijam go etapami i po każdym etapie aplikacja działa.

## Po co ta aplikacja

Często mam więcej pomysłów niż czasu na ich realizację. Zapisuję je w notatkach, ale potem trudno zdecydować, którym się zająć, rozbić go na konkretne zadania i znaleźć na nie czas w ciągu dnia. Ta aplikacja łączy te etapy w jednym miejscu:

pomysł → cel → kroki → plan dnia → praca → podsumowanie

## Jak działa

**Skrzynka pomysłów.** Pomysł zapisuje się jednym polem tekstowym. Później można z niego zrobić cel, odłożyć go albo odrzucić. Pomysły, przy których przez 30 dni nie zapadła decyzja, są oznaczane jako stare, ale nie są usuwane.

**Cele i kroki.** Cel ma listę kroków, a każdy krok szacowany czas. Postęp celu to procent zrobionych kroków. Jednocześnie mogą być aktywne najwyżej 3 cele.

**Plan dnia.** Kroki wstawia się w bloki czasu na tarczy zegara od 8 do 22. Bloki nie mogą na siebie nachodzić.

**Tryb skupienia.** Timer do pracy nad jednym krokiem.

**Podsumowania.** Zamknięcie dnia, widok tygodnia i statystyki: liczba zrobionych kroków, seria dni z rzędu, przewidywana data ukończenia celu.

Każdy zrobiony krok jest w aplikacji pokazywany jako gwiazda, a każdy cel ma swój kolor, ten sam na wszystkich ekranach.

## Funkcje

Gotowe:
- API celów: dodawanie, lista, podgląd, zmiana, usuwanie, sprawdzanie poprawności danych
- szkielet frontendu: nawigacja między ekranami Dziś, Skrzynka i Cele

W planach:
- ekran celów połączony z API
- kroki celu, odhaczanie, procent postępu
- skrzynka pomysłów
- ekran „Dziś” z listą kroków na dziś
- tarcza dnia z blokami czasu i sprawdzaniem kolizji
- prognoza daty ukończenia celu
- tryb skupienia
- widok tygodnia, zamknięcie dnia, statystyki
- konta użytkowników

Możliwa rozbudowa:
- propozycje planu dnia i kroków od AI (tylko jako propozycje do zatwierdzenia)
- materiały do kroków: filmy i artykuły
- tablica, na której łączy się cele, kroki i notatki
- wersja na telefon

## Technologie

- Backend: Python, FastAPI, SQLAlchemy, Pydantic
- Baza danych: SQLite, później PostgreSQL
- Frontend: React, TypeScript, Vite, React Router
- Testy i jakość kodu (później): pytest, Ruff, GitHub Actions

## Architektura

```
Przeglądarka                Serwer                      Dysk
┌──────────────┐  HTTP/JSON  ┌──────────────┐  SQL   ┌────────────┐
│  Frontend    │ ──────────▶ │  Backend     │ ─────▶ │ Baza danych│
│  React       │ ◀────────── │  FastAPI     │ ◀───── │ SQLite     │
└──────────────┘             └──────────────┘        └────────────┘
```

Frontend wyświetla ekrany i wysyła zapytania do backendu. Backend to jedna aplikacja podzielona na części: routery odbierają zapytania HTTP, schemy sprawdzają poprawność danych, modele opisują tabele w bazie. Reguły takie jak limit 3 celów czy brak nakładania się bloków są sprawdzane w backendzie, bo frontend da się obejść.

Kilka decyzji i ich powody:
- Jeden backend zamiast wielu serwisów, bo przy tej skali to najprostsze rozwiązanie.
- SQLite na początek, bo to jeden plik i nie wymaga instalacji. PostgreSQL dopiero wtedy, gdy będzie potrzebny.
- Najpierw wersja dla jednego użytkownika, konta dochodzą później.
- Frontend jako aplikacja jednostronicowa (SPA) w Vite, a nie Next.js, bo backend jest osobny i strona nie potrzebuje renderowania po stronie serwera.
- Każdą funkcję buduję od bazy po ekran, zanim zacznę następną.

## Plan rozwoju

1. Podstawy: API celów, projekt frontendu, nawigacja (gotowe)
2. Cele, kroki, pomysły i ekran Dziś, każde od bazy po ekran (obecny etap)
3. Plan dnia: tarcza zegara, kolizje bloków, prognoza, tryb skupienia
4. Testy, linter, automatyczne sprawdzanie i pierwsza wersja online
5. PostgreSQL, migracje, widok tygodnia i statystyki
6. Konta użytkowników
7. Integracje z AI i materiały do kroków
8. Wdrożenie w Dockerze

## Uruchomienie

Instrukcję uzupełniam w miarę powstawania kolejnych części.

Backend:
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Dokumentacja API: http://127.0.0.1:8000/docs

Frontend:
```bash
cd frontend
npm install
npm run dev
```
Aplikacja: http://localhost:5173
