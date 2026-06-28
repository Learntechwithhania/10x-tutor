@echo off
echo ========================================
echo 10xTutor - GitHub Push Script
echo ========================================
echo.

cd /d "D:\CLASS_4_Assignment\CLASS_4_Task"

echo Step 1: Checking Git status...
git status
echo.

echo Step 2: Setting branch to main...
git branch -M main
echo.

echo ========================================
echo IMPORTANT: Enter YOUR GitHub username
echo ========================================
set /p username="GitHub Username: "
echo.

echo Step 3: Adding remote origin...
git remote add origin https://github.com/%username%/10x-tutor.git
echo.

echo Step 4: Pushing to GitHub...
echo You may need to enter your GitHub credentials:
echo - Username: Your GitHub username
echo - Password: Your GitHub Personal Access Token (NOT password)
echo.
pause

git push -u origin main

echo.
echo ========================================
echo SUCCESS! Code pushed to GitHub!
echo ========================================
echo.
echo Next Steps:
echo 1. Open: https://vercel.com/new
echo 2. Import your repository: %username%/10x-tutor
echo 3. Click Deploy button
echo.
echo Your project will be live in 2-3 minutes!
echo ========================================
pause
