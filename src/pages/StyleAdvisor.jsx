import { useState } from 'react';
import { Link } from 'react-router-dom';
import { styleQuestions, styleRecommendations, services } from '../data/services';

export default function StyleAdvisor() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const current = styleQuestions[step];

  const handleAnswer = (answerId) => {
    const newAnswers = { ...answers, [step]: answerId };
    setAnswers(newAnswers);

    if (step < styleQuestions.length - 1) {
      setStep(s => s + 1);
    } else {
      const topAnswer = Object.values(newAnswers).reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      }, {});
      const dominant = Object.entries(topAnswer).sort((a, b) => b[1] - a[1])[0][0];
      setResult(styleRecommendations[dominant]);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  if (result) {
    const recommendedServices = services.filter(s => result.services.includes(s.id));
    return (
      <div className="page">
        <div className="page-header">
          <h1>Your Style Profile</h1>
        </div>
        <div className="advisor-result fade-in">
          <div className="advisor-result-icon">{'✨'}</div>
          <h2>{result.style}</h2>
          <p>{result.description}</p>

          <div className="advisor-section">
            <h3>Recommended Services</h3>
            <div className="advisor-services">
              {recommendedServices.map(s => (
                <Link to={'/booking?service=' + s.id} key={s.id} className="advisor-service-item">
                  <span>{s.name}</span>
                  <span>${s.price}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="advisor-section">
            <h3>Recommended Products</h3>
            <div className="advisor-products">
              {result.products.map(p => (
                <div key={p} className="advisor-product-chip">
                  <span>{'♡'}</span> {p}
                </div>
              ))}
            </div>
          </div>

          <button className="btn-outline" onClick={handleReset} style={{marginTop: '1rem'}}>
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Style Advisor</h1>
        <p>Find your perfect look</p>
      </div>
      <div className="advisor-quiz fade-in">
        <div className="advisor-progress">
          <div className="advisor-progress-bar">
            <div className="advisor-progress-fill" style={{width: ((step + 1) / styleQuestions.length * 100) + '%'}} />
          </div>
          <span className="advisor-progress-text">{step + 1} of {styleQuestions.length}</span>
        </div>
        <h2>{current.question}</h2>
        <div className="advisor-options">
          {current.options.map(opt => (
            <button
              key={opt.id}
              className="advisor-option"
              onClick={() => handleAnswer(opt.id)}
            >
              <span className="advisor-option-icon">{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
