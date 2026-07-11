# Architect Visualization Workflow System (AVWS)

**Wersja:** 1.0  
**Data wydania:** 10.07.2026  
**Wykonawca:** Jakub Bator Usługi IT  
**Przeznaczenie:** system workflow do obsługi procesu przygotowania, realizacji, komentowania, poprawiania i odbioru projektów wizualizacji architektonicznych.

---

## 1. Opis systemu

AVWS jest dedykowaną aplikacją webową z panelem administracyjnym do prowadzenia projektów wizualizacji architektonicznych. System porządkuje informacje projektowe w jednym miejscu: klientów, briefy, materiały, statusy, komentarze, poprawki, historię oraz protokół odbioru.

Wydanie 1.0 działa jako aplikacja frontendowa Next.js z lokalnym zapisem danych w przeglądarce użytkownika (`localStorage`). Dane przykładowe są dostarczone w celu szybkiej prezentacji i testów odbiorczych.

---

## 2. Główne moduły

- **Monitor główny** — podsumowanie aktywnych projektów, statusów i najbliższych terminów.
- **Projekty** — tworzenie, przeglądanie, filtrowanie i usuwanie projektów.
- **Brief projektu** — formularz wymagań: styl, liczba ujęć, format, rozdzielczość, referencje, deadline, notatki techniczne.
- **Materiały** — rejestr załączników i metadanych plików, takich jak rzuty, modele 3D, referencje, tekstury i pliki finalne.
- **Komentarze i poprawki** — komunikacja projektowa oraz statusy poprawek: nowa, w trakcie, zrobiona, zaakceptowana.
- **Kanban** — przesuwanie projektów między etapami workflow.
- **Klienci** — baza klientów z osobą kontaktową, e-mailem, telefonem i notatkami.
- **Odbiory i protokoły** — inicjowanie protokołu, checklista odbioru, podpis wykonawcy i klienta, druk/zapis PDF przez przeglądarkę.
- **Ustawienia** — dane wykonawcy, nazwa systemu, etapy workflow, typy projektów, reset danych.

---

## 3. Wymagania techniczne

- Node.js 20 lub nowszy
- npm 10 lub nowszy
- przeglądarka: Chrome, Edge, Firefox lub Safari w aktualnej wersji

---

## 4. Uruchomienie lokalne

```bash
npm install
npm run dev
```

Następnie otwórz w przeglądarce:

```text
http://localhost:3000
```

---

## 5. Budowanie wersji produkcyjnej

```bash
npm run build
npm run start
```

Aplikacja jest skonfigurowana jako projekt Next.js. W razie wdrożenia na serwer/VPS/Vercel wymagane jest zbudowanie projektu oraz uruchomienie serwera Next.js zgodnie z dokumentacją środowiska hostingowego.

---

## 6. Dane i trwałość zapisu

Wersja 1.0 zapisuje dane lokalnie w przeglądarce pod kluczami:

```text
avws_clients
avws_projects
avws_settings
```

Dane nie są wysyłane do zewnętrznego backendu. Reset danych jest dostępny w module **Ustawienia**.

---

## 7. Struktura projektu

```text
/app                 główne pliki Next.js
/components          widoki aplikacji: dashboard, projekty, klienci, kanban, odbiory, ustawienia
/lib                 dane startowe, zapis localStorage, utilsy
/types               typy TypeScript
/docs                dokumentacja przekazania i użytkowania
.env.example         przykładowa konfiguracja środowiska
package.json         zależności i skrypty
```

---

## 8. Dokumentacja w paczce

- `docs/01_INSTRUKCJA_URUCHOMIENIA.md`
- `docs/02_OPIS_FUNKCJONALNOSCI.md`
- `docs/03_PROTOKOL_ZDAWCZO_ODBIORCZY.md`
- `docs/04_CHECKLISTA_TESTOW_UAT.md`
- `docs/05_KARTA_PRZEKAZANIA.md`
- `docs/06_CHANGELOG.md`
- `docs/07_MAIL_PRZEKAZANIA.md`

---

## 9. Procedura odbioru

1. Wykonawca przekazuje paczkę aplikacji albo link do repozytorium/środowiska testowego.
2. Zamawiający uruchamia aplikację zgodnie z instrukcją.
3. Zamawiający wykonuje testy odbiorcze według checklisty UAT.
4. W przypadku uwag Zamawiający przekazuje listę poprawek.
5. Po akceptacji strony podpisują protokół zdawczo-odbiorczy.

---

## 10. Dane kontaktowe Wykonawcy

**Jakub Bator Usługi IT**  
ul. Dąbrowska 48, 33-206 Luszowice  
NIP: 8711784069  
E-mail: jbatoritservices@gmail.com
