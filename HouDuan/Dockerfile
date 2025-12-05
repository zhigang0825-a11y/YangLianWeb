# --- Build Stage ---
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app

# 这里是最关键的修改：
# 我们假设构建是在仓库根目录下进行的，所以直接 COPY 整个 HouDuan 文件夹进来
# 或者，如果在 HouDuan 目录下构建，这也能工作（只要文件存在）
COPY pom.xml .
COPY src ./src

# 运行打包命令
RUN mvn clean package -DskipTests

# --- Run Stage ---
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]