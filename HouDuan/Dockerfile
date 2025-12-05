# 使用官方的 OpenJDK 17 镜像作为基础镜像
FROM openjdk:17-jdk-slim

# 设置工作目录
WORKDIR /app

# 将 Maven 构建产物复制到容器中 (假设你会在部署前运行 mvn package)
# 注意：这需要你在 Railway 设置 Build Command 为 ./mvnw clean package -DskipTests
# 或者使用多阶段构建 (Multistage Build)，下面使用多阶段构建更稳妥

# --- Build Stage ---
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# 运行打包命令，跳过测试以加快速度
RUN mvn clean package -DskipTests

# --- Run Stage ---
FROM openjdk:17-jdk-slim
WORKDIR /app
# 从构建阶段复制 jar 包
COPY --from=build /app/target/*.jar app.jar

# 暴露端口 (Railway 会自动注入 PORT 变量，但这行是文档说明)
EXPOSE 8080

# 启动命令
ENTRYPOINT ["java", "-jar", "app.jar"]
