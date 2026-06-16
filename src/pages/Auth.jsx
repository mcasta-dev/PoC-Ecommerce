import { useContext, useState } from "react";
import { set, useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


export default function Auth() {
  const [mode, setMode] = useState("signup");
  const [error, setError] = useState("");
  const { signUp, user, logout, login } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate()

  function onSubmit(data) {
    setError(null)
    let result;
    if (mode === "signup") {
      result = signUp(data.email, data.password);
    } else {
      result = login(data.email, data.password);
    }
    if (result.success) {
      navigate("/")
    } else {
      setError(result.errorMessage);
    }
    console.log(result)
  }

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          {user && <p>usuário logado com o email {user.email}</p>}
          <button onClick={() => logout()}>Logout</button>
          <h1 className="page-title">
            {mode === "signup" ? "Registrar-se" : "Entrar"}
          </h1>
          <form
            className="auth-form"
            action=""
            onSubmit={handleSubmit(onSubmit)}
          >
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                className="form-input"
                type="email"
                id="email"
                {...register("email", { required: "Email é obrigatório" })}
              />
              {errors.email && (
                <span className="form-error">{errors.email.message}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Senha
              </label>
              <input
                className="form-input"
                type="password"
                id="password"
                {...register("password", {
                  required: "Defina uma senha",
                  minLength: {
                    value: 8,
                    message: "A senha deve conter pelo menos 8 caracteres",
                  },
                  maxLength: {
                    value: 16,
                    message: "A senha deve conter no máximo 16 caracteres",
                  },
                })}
              />
              {errors.password && (
                <span className="form-error">{errors.password.message}</span>
              )}
            </div>
            <button className="btn btn-primary btn-large" type="submit">
              {mode === "signup" ? "Registrar" : "Entrar"}
            </button>
          </form>
          <div className="auth-switch">
            {mode === "signup" ? (
              <p>
                Já tem uma conta?{" "}
                <span className="auth-link" onClick={() => setMode("login")}>
                  Login
                </span>
              </p>
            ) : (
              <p>
                Ainda não tem uma conta?{" "}
                <span className="auth-link" onClick={() => setMode("signup")}>
                  Cadastrar
                </span>
              </p>
            )}
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
