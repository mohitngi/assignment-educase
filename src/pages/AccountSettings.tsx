export default function AccountSettings() {
  return (
    <div className="page settings">
      <div className="card settings-card">
        <div className="card__header">Account Settings</div>
        <div className="card__body">
          <div className="profile">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              <span className="avatar__badge" aria-hidden>
              <img src= "/camera.svg" alt="img" style={{ width: "21px", height: "23px" }} />
              </span>
            </div>
            <div className="profile__info">
              <div className="profile__name">Marry Doe</div>
              <div className="profile__email">Marry@Gmail.Com</div>
            </div>
          </div>
          <p className="profile__bio">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
            Dolore Magna Aliquyam Erat, Sed Diam
          </p>
          <div className="dashed-divider" />
        </div>
      </div>
    </div>
  )
}


