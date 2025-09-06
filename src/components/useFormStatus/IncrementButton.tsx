import { useFormStatus } from "react-dom";

const IncrementButton = ({ children }: { children: React.ReactNode }) => {
  const { pending } = useFormStatus();

  console.log(pending);

  return (
    <button type="submit" name="command" disabled={pending} className="border p-2 cursor-pointer">
      {children}
    </button>
  );
};

export default IncrementButton;