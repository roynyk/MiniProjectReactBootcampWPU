import styles from "./Input.module.css";

interface Proptypes {
  label?: string;
  name: string;
  id: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

const Input = (props: Proptypes) => {
  const {
    label,
    name,
    id,
    type = "text",
    placeholder,
    required = false,
    className,
  } = props;
  return (
    <label className={styles.label} htmlFor={id}>
      {label}
      <input
        type={type}
        id={id}
        className={`${styles.input} ${className}`}
        placeholder={placeholder}
        required={required}
        name={name}
      />
    </label>
  );
};

export default Input;
