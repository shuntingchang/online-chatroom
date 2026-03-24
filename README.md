# Chatroom
### How to setup

1. Create a new folder and put src & webpack.config.js file in the folder.
2. Open the terminal and type npm init.
3. npm install --save-dev react react-dom
4. npm install --save-dev webpack webpack-cli webpack-dev-server
5. npm install --save-dev @babel/core babel-loader @babel/preset-env @babel/preset-react
6. npm install react react-dom @mui/material @emotion/react @emotion/styled firebase
7. npm install --save-dev css-loader style-loader
8. npm install @mui/material @mui/icons-material
9. Generate package.json file and add "build": "webpack" to the "scripts" section
10. npm install firebase
11. npm install -g firebase-tools
12. npm run build
13. firebase init
14. Copy "compiled.js" to the build folder
15. firebase deploy

### How to use

1. **Sign Up/Sign In/Sign In with Google:**
   - **Sign Up:**
     - If it's your first time using the application, enter your email and password in the respective fields.
       Click on the "Sign Up" button. Once signed up, enter your desired nickname.
       Click on the "Sign Up" button again. You will be logged in successfully.
   - **Sign In:**
     - If you've already registered, enter your email and password.
       Click on the "Sign In" button. You will be logged in.
   - **Sign In with Google:**
     - Click on the "Sign In with Google" button. Choose your Google account and authorize the application.
       Upon successful login, you will be directed to the chatroom interface.

2. **Creating a New Room:**
   - To create a new chat room, click on the "New Room" button located in the left panel.
     A prompt will appear asking for the name of the new chat room.
     Enter the desired name and click "OK". The new chat room will be created and displayed in the left panel.
     If the chat room list disappears after creating a room, log out and then log in again.

3. **Adding Users to a Room:**
   - To add a user to the current chat room, click on the "Add User" button located at the bottom left.
   - Enter the username of the user you want to add in the prompt that appears and click OK.
     If the user exists, they will be added to the current room.

4. **Logging Out:**
   - To log out, click on the "Log Out" button located at the bottom left.
     You will be logged out of the application and redirected to the login page.

5. **Sending Messages:**
   - Type your message in the text input field at the bottom of the chat area.
   - Press the "Send" button or hit "Enter" on your keyboard to send the message.
     Your message will be displayed in the chat area along with your username.

### Function description

- **Search for Messages:** This feature allows users to search for specific messages within the chatroom. Users can enter keywords or phrases in the search box to filter messages.
- **User Profile:** Your nickname will be displayed in the top left corner of the chatroom interface.

### link

https://chatroom-c4fa3.web.app/
