# --- Build Stage ---
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app

# 复制 pom.xml 和源代码
COPY pom.xml .
COPY src ./src

# 运行打包命令
RUN mvn clean package -DskipTests

# --- Run Stage ---
# 使用更稳定的 eclipse-temurin 镜像作为运行环境
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]