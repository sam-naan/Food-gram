import "../../styles/manageKitchen.css";

export default function ManageKitchen() {
  const meals = [
    {
      title: "Summer Salad Prep",
      views: "1.2k",
      likes: "450",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyTDRRZSIjapwbWUlN37oVTMNovADa-uAW9xb7dtNBzrOLuxT3dVQ_SUA-FTLCI1vD9tax3hnMtuLJ50pV1ZGhvggPvcmOcQPY6tId7pOXzCK04SOhuWARFahLtCNGX459nUN3GhsmhUDBoY2oEjXkCK2YdbnEK9GhrcTxqoyHmESZBudu5YpVVij1zI5-ti5Tgc5tj_VMtsTYGCQ808pxYRHED7BJxux-FHASX7qAvQvD5Kj12VYoR-LAca36N8TcW_rRLL8tdjw"
    },
    {
      title: "Perfect Ribeye Sear",
      views: "890",
      likes: "312",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDffdzYYXCSfMqVAX1LTcS6WS1lpoPvU4ms9oG2TWXYr-jIkp576MD_AcU2GIcw8V2LpBF0_rs9GA4cOdqYmNkZlmSt6To_-ka1nogc2QA2C3ILyextBRICyVKdLHNsoIvKKhH5lxXNohciIYAb0yBHQOiqpTpQ6a_Ct3BE1mGrLZc68R2AvVcqMVEWGzNo4C_g7EjI7V7lyM023GGYPi6KuO0BO1iR8uDgf7YovRcCmF7WzEMrGifYWkQXQlFnhbHSZAuLHhThrQ4"
    },
    {
      title: "Sushi Rolling Masterclass",
      views: "2.5k",
      likes: "1.1k",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1hMvmBP0W2QHyENSmYe14K2dsLVlPOyMZOBpT-VswN0-w2RuUkJPB_-aZiiDyGylajV4hlBAJXN4IhgqYz6kBHR67iRxokuvDT2do7l5rKTxWVqhjtRrLsomKZkeTgnlCJFfQy9ec-nV07urrwgtwwV5KcWILx_YZY8aE66XTg9svq7GzS_yX2X9TBIjBh2mRnngvjW3I177sl8r9WGJP2Rhx3LiTjYMFPX4QXYEkwGO8coKZmLYUsjT96yYLw3S8aRlviCx2ugY"
    },
    {
      title: "Signature Pesto Pasta",
      views: "1.5k",
      likes: "670",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_5cDzTkPcVy3CnaMiMnBairOLz9G6LiZdTiUCRltXrokNH5Nk7N_EdR4jb5PC0FKTFPgU2CiFfLOydqE9JaaEdvUWlqeQbBZ7RQeerTJQJnfLG_vaeKVtKSTGgWx--UeeJqr2E0T45Ll2qInWShGiiyCyoLoqZ-ux_S0A8xUCrGbx2iQVAeo0uqwff-k3am1KIjXgld4RoS3mjA-9JNHrtqru4C4Vuqyc_0kC9VlVdaZcj85AQlE_t8MCZRqdGZPADwPR5yneSJc"
    }
  ];

  return (
    <div className="kitchen-container">

      {/* Header */}
      <header className="kitchen-header">
        <h1 className="title">Manage My Kitchen</h1>

        <button className="profile-btn">
          <span className="material-symbols-outlined">person</span>
        </button>
      </header>

      {/* Manage Meals */}
      <div className="section">
        <div className="section-header">
          <h2>Manage Meals</h2>

          <button className="upload-btn">
            <span className="material-symbols-outlined">add</span>
            Upload
          </button>
        </div>

        <div className="meal-grid">
          {meals.map((meal, index) => (
            <div className="meal-card" key={index}>
              <div
                className="meal-bg"
                style={{ backgroundImage: `url(${meal.img})` }}
              ></div>

              <div className="meal-info">
                <p className="meal-title">{meal.title}</p>

                <div className="meal-stats">
                  <span>▶ {meal.views}</span>
                  <span>❤ {meal.likes}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Card */}
          <div className="add-card">
            <span className="material-symbols-outlined text-3xl">
              add_circle
            </span>
            <p>Add New</p>
          </div>
        </div>
      </div>

      {/* Edit Business Profile */}
      <div className="section">
        <h2>Edit Business Profile</h2>

        <div className="profile-options">
          <button className="profile-option">
            <div className="option-left">
              <span className="material-symbols-outlined">storefront</span>

              <div>
                <p className="option-title">Restaurant Information</p>
                <p className="option-desc">
                  Name, logo, and description
                </p>
              </div>
            </div>

            <span className="material-symbols-outlined">chevron_right</span>
          </button>

          <button className="profile-option">
            <div className="option-left">
              <span className="material-symbols-outlined">schedule</span>

              <div>
                <p className="option-title">Opening Hours</p>
                <p className="option-desc">
                  Manage your weekly schedule
                </p>
              </div>
            </div>

            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}