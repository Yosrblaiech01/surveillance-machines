import React from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  UserPlus,
  Eye,
  ArrowRight,
  Wifi,
  Bell,
  BarChart3,
  Lock,
  Activity,
} from "lucide-react";

import logo from "../assets/logo.png";
import background from "../assets/background.png";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      className="welcome-page"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="overlay"></div>

      <div className="content">
        <div className="left-section">
          <img src={logo} alt="Asteelflash Logo" className="logo" />

          <div className="title-box">
            <h1>
              SURVEILLANCE <br />
              <span>DES MACHINES</span>
            </h1>

            <div className="line"></div>

            <p>
              Surveillez vos équipements en temps réel, détectez les anomalies
              et optimisez la performance de votre production.
            </p>
          </div>

          <div className="features">
            <div className="feature">
              <Wifi />
              <p>
                Surveillance
                <br />
                en temps réel
              </p>
            </div>

            <div className="feature">
              <Bell />
              <p>
                Alertes
                <br />
                instantanées
              </p>
            </div>

            <div className="feature">
              <BarChart3 />
              <p>
                Analyses et
                <br />
                rapports
              </p>
            </div>
          </div>
        </div>

        <div className="right-section">
          <div className="glass-card">
            <div className="icon-circle">
              <Activity size={70} />
              <Wifi className="wifi-small" />
            </div>

            <h2>Bienvenue</h2>

            <p className="subtitle">
              Gérez et surveillez vos machines <br />
              en toute simplicité.
            </p>

            <div className="small-line"></div>

            <button className="main-btn" onClick={() => navigate("/login")}>
              <User />
              <span>Se connecter</span>
              <ArrowRight />
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/register")}
            >
              <UserPlus />
              <span>Créer un compte</span>
              <ArrowRight />
            </button>

            <div className="separator">
              <span></span>
              <p>ou</p>
              <span></span>
            </div>

            <button className="guest-btn">
              <Eye />
              <span>Continuer en tant qu’invité</span>
              <ArrowRight />
            </button>

            <p className="guest-text">
              <Lock size={16} />
              Accédez en mode invité avec des fonctionnalités limitées.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;