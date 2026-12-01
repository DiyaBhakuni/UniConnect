# UniConnect — Modules 3 and 4

Based on the attached **CAMPUSCONNECT / UniConnect** project proposal (pages 6–7, 9–12).

## Included
- **Bus Scheduler:** list buses, routes and ordered stops, arrival/departure times; find by destination or stop; find buses reaching an exact stop by the requested arrival time. No GPS.
- **Faculty:** name/department search; designation, subjects, permitted official email; timetable and classroom; busy/available-from-timetable lookup. No physical tracking.
- React frontend + Spring Boot 3 REST API + MySQL 8.
- Admin-only create/update endpoints protected with HTTP Basic authentication. GET endpoints are public. This is a starter demo, not production-grade campus authentication.
- Illustrative sample records (NOT actual university data).

## Requirements
Java 17, Maven 3.9+, MySQL 8, Node.js 18+.

## Run
1. Start MySQL locally. The DB will be created automatically if MySQL credentials permit (otherwise run `CREATE DATABASE uniconnect;`).
2. Go into `backend`. Set environment variables `DB_USER`, `DB_PASSWORD`, `ADMIN_USER`, `ADMIN_PASSWORD` as needed. Default demo admin username is `admin`, password `change-me-before-deploying` (change it). Run `mvn spring-boot:run`.
3. Go into `frontend`, run `npm install`, then `npm run dev`.
4. Open `http://localhost:5173`.

## Example student GET APIs
- `GET http://localhost:8080/api/buses`
- `GET http://localhost:8080/api/buses?destination=ISBT`
- `GET http://localhost:8080/api/buses/1/schedule`
- `GET http://localhost:8080/api/buses/suitable?destination=ISBT&arriveBy=08:30`
- `GET http://localhost:8080/api/faculty?name=Demo&department=Computer`
- `GET http://localhost:8080/api/faculty/1/timetable`
- `GET http://localhost:8080/api/faculty/1/availability?day=MONDAY&time=10:30`

## Admin write API examples
Protected POST/PUT calls: include HTTP Basic credentials (username/password from ADMIN_USER and ADMIN_PASSWORD).
```
curl -u admin:change-me-before-deploying -H "Content-Type: application/json" -d '{"routeCode":"R-03","source":"Campus","destination":"Airport"}' http://localhost:8080/api/buses/routes
curl -u admin:change-me-before-deploying -H "Content-Type: application/json" -d '{"busNumber":"DEMO-03","route":{"id":1}}' http://localhost:8080/api/buses
curl -u admin:change-me-before-deploying -H "Content-Type: application/json" -d '{"stopName":"Market","stopOrder":4,"arrivalTime":"09:00","departureTime":"09:05"}' http://localhost:8080/api/buses/1/schedule
curl -u admin:change-me-before-deploying -H "Content-Type: application/json" -d '{"name":"Demo Faculty C","department":"Science","designation":"Lecturer","subjects":"Maths"}' http://localhost:8080/api/faculty
curl -u admin:change-me-before-deploying -H "Content-Type: application/json" -d '{"subject":"Java","classroom":"Room 105","day":"WEDNESDAY","startTime":"10:00","endTime":"11:00"}' http://localhost:8080/api/faculty/1/timetable
```
Update an existing bus stop via `PUT /api/buses/schedule/{scheduleId}` using the same stop fields. This project includes admin write endpoints but does not include an admin edit form in React.

## Note
Use university-authorized route schedules and faculty details. The `available` state only means no stored class at that time; it does not guarantee that a teacher is physically free. For production, integrate actual university accounts, roles, stronger authentication, HTTPS, data privacy, and tests.
