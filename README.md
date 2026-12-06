# PawMatch

שרת REST API ב־Node.js ו־Express עבור  לתרגיל הגשה 3 בקורס תכנות לצד שרת סייבר.
**MySQL** ומאורגן בארכיטקטורת **MVC** (`routes`, `controllers`, `models` ו־`util`).

הפרויקט מנהל שני משאבים מרכזיים:
 **בעלי חיים (`animals`)** ו־**עמותות (`shelters`)**, עם שליפה, חיפוש וסינון (`GET`) ושמירת רשומות חדשות (`POST`) מול מסד הנתונים `pawmatch`, וכן פעולות `PUT` ו־`DELETE` שטרם מומשו ומחזירות `501`.

## התקנה והגדרה

יש לפתוח טרמינל בתיקיית הפרויקט ולהתקין את התלויות:

```bash
npm install
```

יש ליצור בתיקיית הפרויקט קובץ `.env` עם פרטי החיבור ל־MySQL (קובץ זה מוחרג ב־`.gitignore` ולא מועלה ל־GitHub):

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=pawmatch
```

## הרצה

להפעלת השרת:

```bash
node app.js
```

לאחר הפעלת השרת על פורט `3000`, ניתן לבדוק את נתיבי ה־`GET` (למשל בדפדפן או ב־Postman):

- `GET http://localhost:3000/api/animals`
- `GET http://localhost:3000/api/animals/featured`
- `GET http://localhost:3000/api/animals/3`
- `GET http://localhost:3000/api/animals/search?type=כלב`
- `GET http://localhost:3000/api/shelters`
- `GET http://localhost:3000/api/shelters/summary`
- `GET http://localhost:3000/api/shelters/101`
- `GET http://localhost:3000/api/shelters/search?region=שפלה`

לבדיקת בקשות `POST` (הוספת בעל חיים או עמותה בפורמט JSON) וכן בדיקות שגיאה וולידציה (`400`, `404`, `500`), מומלץ להשתמש ב־**Postman** ולאמת את הנתונים מול מסד הנתונים MySQL.

## נתיבי API

### בעלי חיים (`/api/animals`)
- `GET /api/animals` – החזרת כל בעלי החיים ממסד הנתונים
- `GET /api/animals/featured` – החזרת בעלי החיים הנבחרים
- `GET /api/animals/search?type=כלב` – חיפוש וסינון בעלי חיים לפי סוג (`type`)
- `GET /api/animals/:id` – שליפת בעל חיים בודד לפי מזהה (`id`)
- `POST /api/animals` – הוספת בעל חיים חדש למסד הנתונים והחזרת מזהה הרשומה שנוצרה
- `PUT /api/animals/:id` – טרם מומש (מחזיר `501`)
- `DELETE /api/animals/:id` – טרם מומש (מחזיר `501`)

### עמותות (`/api/shelters`)
- `GET /api/shelters` – החזרת כל העמותות ממסד הנתונים
- `GET /api/shelters/summary` – החזרת נתוני סיכום על העמותות
- `GET /api/shelters/search?region=שפלה` – חיפוש וסינון עמותות לפי אזור (`region`)
- `GET /api/shelters/:id` – שליפת עמותה בודדת לפי מזהה (`id`)
- `POST /api/shelters` – הוספת עמותה חדשה למסד הנתונים והחזרת מזהה הרשומה שנוצרה
- `PUT /api/shelters/:id` – טרם מומש (מחזיר `501`)
- `DELETE /api/shelters/:id` – טרם מומש (מחזיר `501`)
