import React, { useState, useEffect } from 'react';
import { database, auth } from '../config';
import '../Chatroom.css';
import { ref, set, onValue, push } from 'firebase/database';
import { Button, Typography, TextField, Paper, Chip } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AddIcon from '@mui/icons-material/Add';
import PersonIcon from '@mui/icons-material/Person';
import CreateIcon from '@mui/icons-material/Create';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';


function Chatroom({ userName, onLogout }) {
    const [nowRoom, setNowRoom] = useState("Enter a room to start chatting!!!");
    const [mes, setMes] = useState("");
    const [outList, setOutList] = useState([]);
    const [roomList, setRoomList] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState(""); // 新增搜尋關鍵字的狀態

    useEffect(() => {
        // 加載用戶的所有聊天室列表
        getuserRoom(userName);
        // 加載用戶進入過的聊天室列表
        getEnteredRooms(userName);
        const databaseRef = ref(database, 'users/' + userName);
        onValue(databaseRef, (snapshot) => {
            if (!snapshot.exists()) {
                set(ref(database, 'users/' + userName), "");
            }
        });
    }, [userName]);
    

    useEffect(() => {
        // 加載當前聊天室的聊天歷史記錄
        if (nowRoom !== "Enter a room to start chatting!!!") {
            getroomMessage(nowRoom);
        }
    }, ); // 在 nowRoom 或 searchKeyword 更新時重新加載訊息
    

    const handleMessage = (event) => {
        setMes(event.target.value);
    };

    const sendMessage = () => {
        if (!nowRoom) return; 
    
        // 檢查是否為 Chrome 瀏覽器
        const isChrome = () => {
            const userAgent = navigator.userAgent.toLowerCase();
            return userAgent.indexOf('chrome') > -1 && userAgent.indexOf('safari') === -1;
        };
    
        // 如果使用 Chrome，執行通知功能
        if (isChrome()) {
            // 執行 Chrome 通知功能
            const notification = new Notification("New Message", {
                body: "You received a new message",
            });
            notification.onclick = () => {
                // 點擊通知後的處理
                // console.log("Notification clicked!");
            };
        }
    
        const messageRef = ref(database, `chatRooms/${nowRoom}/message`);
        const newMessageRef = push(messageRef); 
    
        if (!userName || !mes) return;
    
        set(newMessageRef, {
            user: userName,
            mes: mes
        });
    
        setMes("");
        getroomMessage(nowRoom);
    };

    const handleLogout = () => {
        const confirmLogout = window.confirm("Are you sure to logout?");
        if (confirmLogout) {
            auth.signOut()
                .then(() => {
                    onLogout();
                })
                .catch((error) => {
                    // console.log(error.message);
                    alert("Failed to logout");
                });
        }
    };
    
    
    const createRoom = () => {
        const roomName = prompt("Chat room name:");
        if (!roomName) return;
        const databaseRef = ref(database, 'chatRooms/' + roomName);
        set(databaseRef, "");
    
        const userRef = ref(database, `users/${userName}`);
        set(userRef, roomName);

        // 更新用戶進入過的聊天室列表
        updateEnteredRooms(userName, roomName);
    
        setNowRoom(roomName);
        getuserRoom(userName);
        getroomMessage(roomName);
    };
    
    const addUser = () => {
        if (nowRoom === "Enter a room to start chatting!!!") {
            alert("Please add a user in a room.");
            return;
        }
    
        const addUserName = prompt("Add user name?");
        if (!addUserName) return;
    
        // 檢查使用者是否存在於使用者列表中
        const userRef = ref(database, `users/${addUserName}`);
        onValue(userRef, (snapshot) => {
            if (snapshot.exists()) {
                // 如果使用者存在，則繼續檢查他們是否已經在該房間中
                const enteredRoomsRef = ref(database, `enteredRooms/${addUserName}`);
                onValue(enteredRoomsRef, (enteredRoomsSnapshot) => {
                    if (enteredRoomsSnapshot.exists()) {
                        const enteredRooms = enteredRoomsSnapshot.val();
                        if (enteredRooms.includes(nowRoom)) {
                            // alert("User is already in this room.");
                        } else {
                            // 將使用者添加到聊天室中
                            enteredRooms.push(nowRoom);
                            set(enteredRoomsRef, enteredRooms);
                            alert(`${addUserName} is in ${nowRoom}`);
                        }
                    } else {
                        // 如果使用者從未進入過任何聊天室，則創建新的列表並將其添加到其中
                        set(enteredRoomsRef, [nowRoom]);
                        alert(`${addUserName} is in ${nowRoom}`);
                    }
                });
            } else {
                alert("User does not exist.");
            }
        });
    };
    
    const switchRoom = (roomName) => {
        setNowRoom(roomName);
    };
    
    const getuserRoom = (userName) => {
        const databaseRef = ref(database, `users/${userName}`);
        onValue(databaseRef, (snapshot) => {
            if (snapshot.exists()) {
                const list = [];
                snapshot.forEach((childSnapshot) => {
                    list.push(childSnapshot.val());
                });
                setRoomList(list); // 將用戶創建的聊天室列表設置為 roomList
            }
        });
    };
    
    
    const getEnteredRooms = (userName) => {
        const databaseRef = ref(database, `enteredRooms/${userName}`);
        onValue(databaseRef, (snapshot) => {
            if (snapshot.exists()) {
                const enteredRooms = snapshot.val();
                setRoomList(enteredRooms); // 將用戶已進入的聊天室列表設置為 roomList
            }
        });
    };
    

    const updateEnteredRooms = (userName, roomName) => {
        const databaseRef = ref(database, `enteredRooms/${userName}`);
        onValue(databaseRef, (snapshot) => {
            if (snapshot.exists()) {
                const enteredRooms = snapshot.val();
                // 檢查房間是否已經存在於列表中
                if (!enteredRooms.includes(roomName)) {
                    enteredRooms.push(roomName);
                    set(databaseRef, enteredRooms);
                }
            } else {
                // 如果沒有進入過任何房間，則創建一個新列表並添加該房間
                set(databaseRef, [roomName]);
            }
        });
    };
    
    const getroomMessage = (roomName) => {
        const databaseRef = ref(database, `chatRooms/${roomName}/message`);
        onValue(databaseRef, (snapshot) => {
            const list = [];
            snapshot.forEach((childSnapshot) => {
                const message = childSnapshot.val().mes;
                const talker = childSnapshot.val().user;
                if (message.toLowerCase().includes(searchKeyword.toLowerCase())) { // 檢查訊息是否包含關鍵字
                    list.push({ user: talker, speak: message });
                }
            });
            setOutList(list);
        });
    };
    

    return (
        <div className="container">
            <div className="sidebar">
                <Paper square elevation={2} className="scroll1">
                    <div className="space"></div> {/* 添加一個空的 div 元素 */}
                    <Chip icon={<PersonIcon />} label={userName} className="person"/>
                    <div className="room-list">
                        {roomList.map((element, index) => (
                            <button key={index} className={element === nowRoom ? "active" : ""} onClick={() => switchRoom(element)}>
                                <Typography align="center">{element}</Typography> {/* 將 Typography 的文字置中 */}
                            </button>
                        ))}
                    </div>
                </Paper>
                <div className="bb">
                    <Button size="small" variant="contained" startIcon={<ExitToAppIcon />} onClick={handleLogout} className="bb-button">Log Out</Button>
                    <Button size="small" variant="contained" startIcon={<AddIcon />} onClick={addUser} className="bb-button">Add User</Button>
                    <Button size="small" variant="contained" startIcon={<CreateIcon />} onClick={createRoom} className="bb-button">New Room</Button>
                </div>
            </div>
            <div className="divider"></div>
            <div className="chat-area">
                <Typography variant="h6" className="room-header">
                    <MeetingRoomIcon /> {nowRoom}
                </Typography>
                <div className="space"></div> {/* 添加一個空的 div 元素 */}
                <TextField
                    size="small"
                    className="search-input"
                    id="search-input"
                    label="Search"
                    variant="outlined"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />
                <div className="space"></div> {/* 添加一個空的 div 元素 */}                
                <Paper square elevation={2} className="scroll2">
                    {outList.map((element, index) => (
                        <div key={index} className={`message ${element.user === userName ? 'right' : 'left'}`}>
                            {element.user !== userName && (
                                <div className="user-info">
                                    <AccountCircleIcon  className="user-icon" />
                                    <Typography variant="body2" className="username" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
                                        {element.user}
                                    </Typography>
                                </div>
                            )}
                            <Chip label={element.speak} color={element.user === userName ? "primary" : "secondary"} className="message-chip" />
                        </div>
                    ))}
                </Paper>
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <div className="footer">
                    <TextField size="small" id="outlined-basic" label="" variant="outlined" value={mes} onChange={handleMessage} className="footer-input"/>
                    <Button variant="contained" endIcon={<SendIcon />} onClick={sendMessage} className="footer-button">Send</Button>
                </div>
            </div>
        </div>
    ); 
}

export default Chatroom;
