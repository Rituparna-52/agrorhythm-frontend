function Card({ title, description }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 m-3 w-64 transform hover:scale-105 transition-transform duration-300">
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}

export default Card;



