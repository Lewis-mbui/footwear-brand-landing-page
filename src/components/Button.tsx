interface Props {
  label: string;
  iconURL?: string;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  fullWidth?: boolean;
}

const Button = ({
  label,
  iconURL,
  backgroundColor,
  textColor,
  borderColor,
  fullWidth = false,
}: Props) => {
  return (
    <button
      className={`
        flex 
        justify-center 
        items-center 
        gap-2 
        px-7 
        py-4 
        border 
        font-montserrat 
        text-lg 
        leading-none 
        rounded-full
        ${fullWidth ? "w-full" : ""} 
        ${backgroundColor || "bg-coral-red"} 
        ${textColor || "text-white"}
        ${borderColor || "border-coral-red"}
      `}
    >
      {label}
      {iconURL && (
        <img src={iconURL} alt="" className="ml-2 rounded-full w-5 h-5" />
      )}
    </button>
  );
};

export default Button;
