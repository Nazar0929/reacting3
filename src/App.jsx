
import user from "./user.json"
import Profile from './components/Profile';
import Statistics from './components/Statistics/Statistics';
import data from "./data.json";
import friends from "./friends.json";
import FriendList from "./components/Friends/FriendList";
import transactions from "./transactions.json";
import TransactionHistory from "./components/Transaction/TransactionHistory";


import './App.css'

function App() {
  return (
    <>
    <div>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
    </div>
    <div>
      <Statistics title="Upload stats" stats={data} />

    </div>
    <FriendList friends={friends} />
    <TransactionHistory items={transactions} />
    
    </>
  );
}


export default App
