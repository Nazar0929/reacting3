

import style from "../Friends/Friends.module.css"

export default function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li className={style.item}>
      <span className={isOnline ? "status online" : "status offline"}></span>
      <img
        className={style.imag}
        src={avatar}
        alt="User avatar"
        width="48"
      />
      <p className="name">{name}</p>
    </li>
  );
}