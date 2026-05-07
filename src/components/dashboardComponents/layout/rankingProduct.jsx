export default function RankingColumn({
  title,
  items = [],
  color = "success",
  darkMode
}) {
  const styles = {
  light: {
    success: {
      border: "border-green-500",
      text: "text-green-600",
      line: "bg-green-500",
    },
    error: {
      border: "border-red-500",
      text: "text-red-600",
      line: "bg-red-500",
    },
    normal: {
      border: "border-gray-500",
      text: "text-gray-700",
      line: "bg-gray-500",
    },
  },
  dark: {
    success: {
      border: "border-green-500",  // un peu plus clair pour contraste
      text: "text-green-500",
      line: "bg-green-400",
    },
    error: {
      border: "border-red-500",
      text: "text-red-500",
      line: "bg-red-400",
    },
    normal: {
      border: "border-gray-500",
      text: "text-gray-400",
      line: "bg-gray-400",
    },
  },
};


  const current = !darkMode ? styles["light"][color] : styles["dark"][color];

 return (
  <div className="flex-1">
    <h3 className={`mb-6 font-semibold ${current.text} text-lg texg`}>
      {title}
    </h3>

    <div className="space-y-1 relative">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <div key={item.id} className="flex items-start gap-4 relative">
            {/* Cercle + trait */}
            <div className="relative flex flex-col items-center">
              {/* Trait vertical qui traverse le cercle */}
              {!isLast && (
                <div
                  className={`absolute top-1/2 left-1/2 w-px ${current.line}`}
                  style={{ height: '100%', transform: 'translate(-50%, 0)' }}
                />
              )}
              {index !== 0 && (
                <div
                  className={`absolute bottom-1/2 left-1/2 w-px ${current.line}`}
                  style={{ height: '100%', transform: 'translate(-50%, 0)' }}
                />
              )}

              {/* Cercle */}
              <div
                className={`
                  w-9 h-9 rounded-full border-2
                  flex items-center justify-center
                  font-semibold bg-white z-10
                  ${current.border} ${current.text}
                `}
              >
                {index + 1}
              </div>
            </div>

            {/* Contenu libre */}
            <div className="flex-1 pb-6 dark:text-gray-100">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

}
