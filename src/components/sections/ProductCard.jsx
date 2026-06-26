import styles from "./ProductCard.module.css";

const fitnessData = [
  {
    id: 1,
    title: "Dumbbells",
    image: "/Card1.jpg",
    desc: "Build strength and endurance with our premium dumbbells designed for every workout.",
  },
  {
    id: 2,
    title: "Battle Rope",
    image: "/Card2.jpg",
    desc: "Powerful conditioning equipment for cardio and strength training.",
  },
  {
    id: 3,
    title: "Weight Plates",
    image: "/Card3.jpg",
    desc: "Heavy-duty plates built for durability and performance.",
  },
  {
    id: 4,
    title: "Treadmill",
    image: "/Card4.jpg",
    desc: "Achieve your fitness goals with smooth and reliable running support.",
  },
];

export default function FitnessGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {fitnessData.map((item) => (
          <div
            key={item.id}
            className={styles.card}
            style={{
              backgroundImage: `url(${item.image})`,
            }}
          >
            <div className={styles.overlay}>
              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button className={styles.btn}>
                →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}