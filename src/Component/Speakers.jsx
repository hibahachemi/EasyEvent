 const  speakersData = [
  {
    id: 1,
    name: " Ahmed ALi",
    title: " Frontend Developer",
    topic: "React",
    image: "/images/speaker1.jpg" 
  },
  {
    id: 2,
    name: "Hiba",
    title: "UX Designer",
    topic: "CSS",
    image: "/images/speaker2.jpg"
  },
  
  {
    id: 3,
    name: "Khalid",
    title:"SoftWare engineer",
    topic: "Next.js",
    image: "/images/speaker3.jpg" 
  }
]
export default function Speakers() {
  return (
    <div className="speakers">
      { speakersData.map(s => (
        <div key={s.id}>
          <img src={s.image} alt={s.name} />
          <h2>{s.name}</h2>
          <p>{s.title}</p>
          <p>{s.topic}</p>
        </div>
      ))}
    </div>
  );
}