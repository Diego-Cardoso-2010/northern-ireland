import Icon from './Icon.jsx';
import SectionHeading from './SectionHeading.jsx';

const FACTS = [
  { icon: 'pin', label: 'Localização', value: 'Nordeste da ilha da Irlanda' },
  { icon: 'building', label: 'Capital', value: 'Belfast' },
  { icon: 'flag', label: 'País soberano', value: 'Reino Unido' },
  { icon: 'users', label: 'População', value: 'Cerca de 1,9 milhão de habitantes' },
  { icon: 'coin', label: 'Moeda', value: 'Libra esterlina (£)' },
  { icon: 'speech', label: 'Idioma predominante', value: 'Inglês' },
  {
    icon: 'cloud',
    label: 'Clima',
    value: 'Temperado oceânico, com chuvas frequentes e temperaturas geralmente amenas',
  },
];

export default function About() {
  return (
    <section id="conheca" className="section" aria-labelledby="conheca-title">
      <div className="container">
        <SectionHeading
          id="conheca-title"
          eyebrow="Conhecendo a Irlanda do Norte"
          title="Uma região pequena, com uma identidade enorme"
          intro="A Irlanda do Norte ocupa o canto nordeste da ilha da Irlanda. Com costas dramáticas, montanhas suaves e cidades vibrantes, concentra séculos de história em poucos quilômetros."
        />

        <ul className="facts-grid">
          {FACTS.map((f, i) => (
            <li key={f.label} className="fact reveal" style={{ '--i': i }}>
              <span className="fact-icon">
                <Icon name={f.icon} size={26} />
              </span>
              <div>
                <p className="fact-label">{f.label}</p>
                <p className="fact-value">{f.value}</p>
              </div>
            </li>
          ))}
        </ul>

        <aside className="note reveal" aria-label="Esclarecimento importante">
          <h3>Não confunda: Irlanda do Norte ≠ República da Irlanda</h3>
          <p>
            A Irlanda do Norte faz parte do <strong>Reino Unido</strong> e tem Belfast como capital.
            A <strong>República da Irlanda</strong>, com capital em Dublin, é um país independente
            que ocupa a maior parte da ilha. Os dois territórios dividem a mesma ilha, mas têm
            governos, moedas e sistemas políticos distintos.
          </p>
        </aside>
      </div>
    </section>
  );
}
