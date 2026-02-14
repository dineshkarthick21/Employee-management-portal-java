# Stage 1: Build with Maven on Java 24
FROM maven:3.9.9-eclipse-temurin-24 AS build
WORKDIR /app

# Copy pom.xml and download dependencies
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy source code and build
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime with Java 24
FROM eclipse-temurin:24-jdk
WORKDIR /app

# Copy the jar from build stage
COPY --from=build /app/target/Employee-management-System-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

