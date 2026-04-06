@echo off
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.9
if not exist "%MAVEN_HOME%" (
  echo Downloading Maven...
)
"%MAVEN_HOME%\bin\mvn" %*
