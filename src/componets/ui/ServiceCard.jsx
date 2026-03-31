function ServiceCard({
  image,
  title,
  description = [],
  imageAlt,
  reverse = false,
}) {
  return (
    <div
      className={`flex ${reverse ? "flex-row-reverse space-x-reverse" : "flex-row"} space-x-8 relative h-100 p-2`}
    >
      <img
        src={image}
        alt={imageAlt}
        className={`object-cover h-full w-1/2 ${reverse ? "rounded-l-lg" : "rounded-r-lg"}`}
      />
      <div className="flex flex-col space-y-5 items-start">
        <h3 className="text-2xl font-bold">{title}</h3>
        {description && (
          <ul>
            {description.map((item, index) => (
              <li className="list-disc ml-4" key={index}>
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
