import { useState } from "react";
import { supabase } from "../supabaseClient";
import { Mail, Lock, User, ArrowLeft, UserPlus, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import background from "../assets/background.png";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Operateur");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role,
        },
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Compte créé avec succès. Vérifiez votre email.");
      setFullName("");
      setEmail("");
      setRole("Operateur");
      setPassword("");
    }

    setLoading(false);
  };

  return (
    <div
      className="register-page"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="register-overlay"></div>

      <div className="register-card">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          Retour
        </Link>

        <div className="register-icon">
          <UserPlus size={70} />
        </div>

        <h1>Créer un compte</h1>

        <p className="register-subtitle">
          Inscrivez-vous pour surveiller vos machines.
        </p>

        <form onSubmit={handleRegister}>
          <div className="register-input">
            <User size={21} />
            <input
              type="text"
              placeholder="Nom complet"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="register-input">
            <Mail size={21} />
            <input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="register-input">
            <UserPlus size={21} />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="role-select"
              required
            >
              <option value="Administrateur">Administrateur</option>
              <option value="Technicien">Technicien</option>
              <option value="Operateur">Opérateur</option>
            </select>
          </div>

          <div className="register-input">
            <Lock size={21} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="6"
              required
            />
            <Eye
              size={21}
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <small>Le mot de passe doit contenir au moins 6 caractères.</small>

          <button className="register-btn" disabled={loading}>
            {loading ? "Création..." : "Créer mon compte"}
          </button>
        </form>

        {message && <p className="register-message">{message}</p>}

        <p className="register-footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;