function ServiceCard({
  image,
  title,
  description = [],
  imageAlt,
  reverse = false,
}) {
  return (
    <div
      className={`flex flex-col ${reverse ? "md:flex-row-reverse md:space-x-reverse" : "md:flex-row"} md:space-x-8 relative bg-white md:bg-transparent rounded-2xl md:rounded-none overflow-hidden h-full p-2`}
    >
      <img
        src={image}
        alt={imageAlt}
        className={`object-cover h-64 md:h-full w-full md:w-1/2 ${reverse ? "md:rounded-l-lg" : "md:rounded-r-lg"} rounded-t-2xl md:rounded-t-none`}
      />
      <div className="flex flex-col space-y-4 md:space-y-5 p-6 md:p-0 items-start">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900">{title}</h3>
        {description && (
          <ul className="space-y-2">
            {description.map((item, index) => (
              <li className="list-disc ml-5 text-slate-600 font-medium" key={index}>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ServiceCard;
