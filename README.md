# ZipCircuit — URL Shortener

A full-stack URL shortener built with Spring Boot and vanilla HTML/CSS/JavaScript.

## Features

- Shorten long URLs into compact links (`http://localhost:8080/{code}`)
- Click tracking — every redirect increments the click count
- Statistics dashboard — total URLs, total clicks, recent URLs
- Copy-to-clipboard for shortened links
- Persistent storage via H2 database (JPA)
- Clean, responsive UI with subtle animations

## Tech Stack

- **Backend**: Java 21, Spring Boot 4, Spring Data JPA, Hibernate
- **Database**: H2 (in-memory)
- **Frontend**: HTML5, CSS3, vanilla JavaScript (fetch API)
- **Build**: Maven

## Project Structure

```
urlshortener/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/com/abhiditya/urlshortener/
    │   │   ├── UrlshortenerApplication.java   # App entry point
    │   │   ├── controller/
    │   │   │   ├── UrlController.java         # REST API (/api/*)
    │   │   │   └── RedirectController.java    # Short URL redirects
    │   │   ├── model/
    │   │   │   └── Url.java                   # JPA entity
    │   │   ├── repository/
    │   │   │   └── UrlRepository.java         # Spring Data JPA
    │   │   └── service/
    │   │       └── UrlService.java            # Business logic
    │   └── resources/
    │       ├── application.properties         # DB + JPA config
    │       └── static/
    │           ├── index.html                 # Main page
    │           ├── css/style.css              # Styles + animations
    │           └── js/app.js                  # Frontend logic
    └── test/
        └── java/com/abhiditya/urlshortener/
            ├── UrlTest.java                  # Model unit test
            └── UrlshortenerApplicationTests.java
```

## How to Run

```bash
cd urlshortener
mvn spring-boot:run
```

Then open **http://localhost:8080**

### H2 Console (debugging)

- URL: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:urlshortener`
- User: `sa` · Password: *(empty)*

## API Endpoints

| Method | Endpoint              | Description                              |
|--------|-----------------------|------------------------------------------|
| POST   | `/api/shorten`        | Shorten a URL — body: `{"url": "..."}`   |
| GET    | `/api/urls`           | List all shortened URLs                  |
| GET    | `/api/stats/{code}`   | Get stats for a short code               |
| GET    | `/{code}`             | Redirect to original URL                 |

### Example

```bash
curl -X POST http://localhost:8080/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

Response:

```json
{
  "id": 1,
  "shortCode": "b",
  "originalUrl": "https://example.com",
  "shortUrl": "http://localhost:8080/b",
  "clickCount": 0,
  "createdAt": 1771861551135
}
```

## Notes

- Short codes are generated with Base62 encoding from an incrementing counter
- Data is stored in an in-memory H2 database — it resets on restart
- `spring.jpa.show-sql=true` is enabled for debugging; disable for production
