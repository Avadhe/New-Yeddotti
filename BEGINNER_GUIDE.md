# Beginner's Guide to Running Your Portfolio

This guide is designed for users who are new to web development and Node.js. Don't worry if you're not familiar with these technologies—we'll walk you through everything step by step!

## 📚 What You Need to Know

### What is Node.js?
Node.js is a JavaScript runtime that allows you to run JavaScript code outside of a web browser. Think of it as the engine that powers your portfolio website during development.

### What is npm/pnpm?
npm (Node Package Manager) and pnpm are tools that help manage software libraries (called "packages") that your project needs. They automatically download and organize these libraries for you.

### What is a Development Server?
A development server is a local version of your website that runs on your computer. It allows you to see changes in real-time as you edit your code.

## 🖥️ System Requirements

Before you start, make sure your computer has:
- At least 2GB of free disk space
- Internet connection (for downloading packages)
- Administrator access (for installing software)

## 📥 Step 1: Install Node.js

Node.js comes with npm, so installing Node.js gives you both.

### On Windows:
1. Go to [nodejs.org](https://nodejs.org)
2. Download the "LTS" (Long Term Support) version
3. Run the installer and follow the prompts
4. Click "Next" through all screens, accepting defaults
5. Click "Install" when prompted

### On macOS:
1. Go to [nodejs.org](https://nodejs.org)
2. Download the "LTS" version for macOS
3. Run the installer and follow the prompts
4. Enter your password when asked

### On Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Fedora
sudo dnf install nodejs npm
```

### Verify Installation:
Open your terminal/command prompt and type:
```bash
node --version
npm --version
```

You should see version numbers. If you do, Node.js is installed correctly!

## 📂 Step 2: Navigate to Your Project

### On Windows:
1. Open Command Prompt (search for "cmd" in Start menu)
2. Type: `cd C:\path\to\geetha-portfolio` (replace with your actual path)

### On macOS/Linux:
1. Open Terminal
2. Type: `cd /path/to/geetha-portfolio`

**Tip:** You can drag and drop your project folder into the terminal window to automatically get the correct path.

## 📦 Step 3: Install Dependencies

Dependencies are the libraries your project needs to run. Install them by typing:

```bash
npm install
```

This will:
- Read the `package.json` file (which lists all needed libraries)
- Download all libraries to a `node_modules` folder
- Take 2-5 minutes depending on your internet speed

**Don't worry if you see warnings—they're usually not a problem!**

## 🚀 Step 4: Start the Development Server

Now that everything is installed, start your local website:

```bash
npm run dev
```

You should see output like:
```
➜  Local:   http://localhost:3000/
➜  Network: http://169.254.0.21:3000/
```

## 🌐 Step 5: View Your Portfolio

1. Open your web browser (Chrome, Firefox, Safari, Edge, etc.)
2. Go to: `http://localhost:3000`
3. Your portfolio should appear!

## ✏️ Step 6: Make Changes

Now you can edit your portfolio! Here's how:

### Edit Your Information:
1. Open the project folder in a text editor (like Visual Studio Code)
2. Navigate to: `client/src/pages/Home.tsx`
3. Find the sections you want to change (look for your name, job title, etc.)
4. Make your changes and save the file
5. Your browser should automatically refresh and show your changes!

### Common Things to Change:

**Your Name and Title:**
Look for lines like:
```
Yedoti Geetha Muneendra
Software Development Engineer
```

**Your Email:**
Look for:
```
muneedra.yedoti9876@gmail.com
```

**Your Social Links:**
Look for URLs like:
```
https://linkedin.com/in/geetha-muneendra
```

**Your Skills:**
Find the section with skill names and update them.

**Your Experience:**
Find job titles, company names, and descriptions.

**Your Projects:**
Update project titles, descriptions, and details.

## 🎨 Step 7: Customize Colors (Optional)

Want to change the color scheme? It's easy!

1. Open: `client/src/index.css`
2. Find the section that starts with `:root {`
3. Look for lines like:
   ```css
   --primary: #64FFDA;  /* Electric Cyan */
   --foreground: #0A192F;  /* Deep Midnight Blue */
   ```
4. Change the color codes (the `#XXXXXX` values) to your preferred colors
5. Save and your browser will update automatically!

**Color Picker Tools:**
- [ColorPicker.com](https://www.colorpicker.com)
- [Coolors.co](https://coolors.co)

## 🖼️ Step 8: Change Your Profile Photo

1. Find a photo you want to use (JPG or PNG format)
2. Open: `client/src/pages/Home.tsx`
3. Find the line with `<img src="..."`
4. Replace the URL with your photo URL
5. Save and refresh your browser

**Where to Host Your Photo:**
- [Imgur](https://imgur.com) - Free image hosting
- [CloudFlare Images](https://www.cloudflare.com/products/cloudflare-images/)
- Your own web server

## ⏹️ Step 9: Stop the Development Server

When you're done working, press `Ctrl+C` in your terminal to stop the server.

## 🔧 Troubleshooting

### "npm: command not found"
- Node.js isn't installed or not in your PATH
- Restart your terminal/command prompt after installing Node.js
- Try reinstalling Node.js

### "Port 3000 is already in use"
- Another application is using port 3000
- Close other development servers
- Or use a different port: `npm run dev -- --port 3001`

### "Changes aren't showing up"
- Hard refresh your browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Check that you saved your file
- Look for error messages in the terminal

### "npm install is taking forever"
- Your internet connection might be slow
- Try again later
- Or use `npm install --legacy-peer-deps` if you get peer dependency errors

### "I see a blank page"
- Check the browser console for errors (F12 key)
- Make sure the development server is running
- Try clearing your browser cache

## 📚 Learning Resources

If you want to learn more:

- **JavaScript Basics:** [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **React Tutorial:** [React Official Docs](https://react.dev)
- **Tailwind CSS:** [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- **Web Development:** [FreeCodeCamp](https://www.freecodecamp.org)

## 🚀 Next Steps

Once you're comfortable with the basics:

1. **Customize the design** - Change colors, fonts, and layouts
2. **Add your content** - Update all personal information
3. **Deploy your portfolio** - Put it online (see GITHUB_DEPLOYMENT_GUIDE.md)
4. **Share it** - Send the link to recruiters and on LinkedIn

## 💡 Tips for Success

- **Save frequently** - Use `Ctrl+S` (Windows) or `Cmd+S` (Mac)
- **One change at a time** - Make small changes and test them
- **Use the browser's developer tools** - Press F12 to inspect elements
- **Don't be afraid to experiment** - You can always undo changes
- **Keep backups** - Save a copy of your project before making major changes

## 🆘 Need Help?

If you get stuck:

1. **Read error messages carefully** - They often tell you what's wrong
2. **Check the documentation** - Look in the README.md or other guide files
3. **Search online** - Most common issues have solutions on Stack Overflow
4. **Ask for help** - Don't hesitate to reach out to someone technical

## 🎉 Congratulations!

You now know how to run and customize your portfolio! You're on your way to becoming a web developer. Keep learning and building amazing things!

---

**Remember:** Everyone starts as a beginner. The fact that you're learning and building your portfolio is awesome! 🚀
