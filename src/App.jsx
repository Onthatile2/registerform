import { useForm } from "react-hook-form";
import "./App.css";

export default function App() {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>First Name</label>
      <input {...register("firstName")} placeholder="enter your first name"/>

      <label>Last name</label>
      <input {...register("lastname")}/>

      <label>Email</label>
      <input {...register("email")} placeholder="thati@gmail.com"/>

      <label>Gender</label>
<div className="radio-group">
  {["female", "male", "other"].map((x) => (
    <label key={x}>
      <input type="radio" value={x} {...register("gender")} />
      {x.charAt(0).toUpperCase() + x.slice(1)}
    </label>
  ))}
</div>


      <label>Prefered Language</label>
      <select {...register("language")}>
        <option value="english">English</option>
        <option value="afrikaans">Afrikaans</option>
        <option value="zulu">Zulu</option>
        <option value="sotho">Sotho</option>
        <option value="venda">Venda</option>
          <option value="changan">Tsonga</option>

      </select>



      <input type="submit" />
    </form>
  );
}
