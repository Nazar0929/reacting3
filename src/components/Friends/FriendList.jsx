import FriendListItem from "./FriendListItem";
import style from "../Friends/Friends.module.css"
export default function FriendList({ friends }) {
  return (
    <section className={style.sections}>
    <ul className={style.list}>
      {friends.map(friend => (
        <FriendListItem
          key={friend.id}
          avatar={friend.avatar}
          name={friend.name}
          isOnline={friend.isOnline}
        />
      ))}
    </ul>
    </section>
  );
}