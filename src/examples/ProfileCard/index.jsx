import { useState } from 'react';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 个人资料卡片组件
 * @param {object} props
 * @param {string} props.name - 用户名
 * @param {string} props.bio - 简介
 * @param {string} props.profilePicture - 头像 URL
 */
const ProfileCard = ({ name, bio, profilePicture }) => {
  const [bgColor, setBgColor] = useState('#f0f0f0');

  const handleMouseEnter = () => {
    setBgColor('#d1c4e9');
  };

  const handleMouseLeave = () => {
    setBgColor('#f0f0f0');
  };

  return (
    <div
      className="profile-card"
      style={{ backgroundColor: bgColor }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="profile-picture-wrapper">
        <img
          src={profilePicture}
          alt={`${name}'s profile`}
          className="profile-picture"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.classList.add('profile-picture-fallback');
          }}
        />
      </div>
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-bio">{bio}</p>
      </div>
    </div>
  );
};

/**
 * 示例7: 个人资料卡片
 * 演示事件处理和动态样式
 */
const ProfileCardExample = () => {
  return (
    <ExampleContainer title="Profile Card">
      <div className="profile-card-container">
        <ProfileCard
          name="Profile Name"
          bio="Hello I am a Computer science student in BLDEACET"
          profilePicture="logo.png"
        />
      </div>
    </ExampleContainer>
  );
};

export default ProfileCardExample;
