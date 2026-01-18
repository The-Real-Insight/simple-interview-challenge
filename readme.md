# Mini Coding Challenge – Node.js Backend

## Ausgangslage
Du erhältst ein sehr einfaches Node.js Backend auf Basis von **Express**.  
Die Anwendung stellt zwei Endpunkte zur Verfügung:

- `POST /users` – legt einen neuen User an
- `GET /users/:id` – gibt einen User anhand der ID zurück

⚠️ **Wichtig:**  
Im bestehenden Code ist **mindestens ein Fehler** enthalten, durch den die API nicht korrekt funktioniert.

---

## Deine Aufgaben

### 1. Bugfix
- Analysiere den bestehenden Code
- Behebe den Fehler, sodass `GET /users/:id` zuverlässig funktioniert

---

### 2. Kleine Erweiterung

- Input-Validierung für `POST /users`  
  (z. B. `name` ist Pflichtfeld)
- Korrekte HTTP-Statuscodes  
  (z. B. `404` bei nicht gefundenem User, `400` bei ungültigem Input)
- Zusätzlicher Endpoint `DELETE /users/:id`


## Lokales Starten

```bash
npm install
node index.js
``` 

## Lokales Testen

```bash
# User anlegen
curl -X POST http://localhost:3005/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'

# User abrufen
curl http://localhost:3005/users/1
```