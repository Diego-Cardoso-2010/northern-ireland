import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';

const ROWS = [
  { icon: 'building', label: 'Capital', ni: 'Belfast', roi: 'Dublin' },
  { icon: 'flag', label: 'Status político', ni: 'Faz parte do Reino Unido', roi: 'País independente' },
  { icon: 'coin', label: 'Moeda', ni: 'Libra esterlina (£)', roi: 'Euro (€)' },
  { icon: 'users', label: 'Governo', ni: 'Governo regional (autonomia dentro do Reino Unido)', roi: 'Governo nacional próprio' },
];

export default function Comparison() {
  return (
    <section id="comparacao" className="section section--alt" aria-labelledby="comparacao-title">
      <div className="container">
        <SectionHeading
          id="comparacao-title"
          eyebrow="Irlanda do Norte × República da Irlanda"
          title="Uma ilha, dois sistemas"
          intro="As duas regiões compartilham a mesma ilha, mas possuem sistemas políticos e administrativos diferentes."
        />

        <div className="compare reveal" role="table" aria-label="Comparação entre Irlanda do Norte e República da Irlanda">
          <div className="compare-head" role="row">
            <span role="columnheader" className="compare-corner" />
            <span role="columnheader" className="compare-col compare-col--ni">Irlanda do Norte</span>
            <span role="columnheader" className="compare-col compare-col--roi">República da Irlanda</span>
          </div>
          {ROWS.map((r) => (
            <div className="compare-row" role="row" key={r.label}>
              <span role="rowheader" className="compare-label">
                <Icon name={r.icon} size={20} /> {r.label}
              </span>
              <span role="cell" className="compare-cell" data-col="Irlanda do Norte">{r.ni}</span>
              <span role="cell" className="compare-cell" data-col="República da Irlanda">{r.roi}</span>
            </div>
          ))}
        </div>

        <p className="compare-note reveal">
          Apesar das diferenças políticas, a ilha compartilha laços culturais, históricos e econômicos, e
          o trânsito entre os dois lados da fronteira é parte do dia a dia de muitas pessoas.
        </p>
      </div>
    </section>
  );
}
