import colors from 'client/styles/colors';
import { Card } from 'client/components/Form/Card';
import Row from 'client/components/Form/Row';
import { fromFinding } from 'client/components/misc/Icon';
import type { Vuln } from 'client/utils/result-processor';
import { formatNumber } from 'client/utils/format';
import checkVulns from 'client/analysis/rules/vulnerabilities';

const cardStyles = `
  .cves {
    max-height: 22rem;
    overflow: auto;
  }
  .cves a {
    color: ${colors.textColor};
    &:hover { color: ${colors.primaryIncreasedContrast} }
  }
  b { color: ${colors.danger} }
  small { color: ${colors.textColorSecondary} }
`;

const cveDetails = (v: Vuln) =>
  [
    v.epss != null && `EPSS ${formatNumber(v.epss * 100, { digits: 1 })}%`,
    v.cvss != null && `CVSS ${formatNumber(v.cvss, { digits: 1 })}`,
    v.port && `${v.product || 'Port'} ${v.port}`,
  ]
    .filter(Boolean)
    .join(' · ');

const cveList = (list: Vuln[]) =>
  list
    .map((v) => [v.id, v.kev && 'Exploited', cveDetails(v)].filter(Boolean).join(' · '))
    .join('\n');

const VulnerabilitiesCard = (props: {
  data: any;
  title: string;
  actionButtons: any;
}): JSX.Element => {
  const vulns: Vuln[] = props.data.vulns || [];
  const exploited = vulns.filter((v) => v.kev);
  const [finding] = checkVulns(props.data);
  return (
    <Card heading={props.title} actionButtons={props.actionButtons} styles={cardStyles}>
      <Row
        lbl="Known CVEs"
        val={vulns.length || 'None'}
        copyText={cveList(vulns)}
        term="cve"
        {...fromFinding(finding)}
      />
      {exploited.length > 0 && (
        <Row
          lbl="Actively exploited"
          val={exploited.length}
          copyText={cveList(exploited)}
          status="error"
          term="known-exploited"
        />
      )}
      <div className="cves">
        {vulns.map((v) => (
          <Row key={v.id}>
            <span>
              <a href={`https://nvd.nist.gov/vuln/detail/${v.id}`} target="_blank" rel="noreferrer">
                {v.id}
              </a>{' '}
              {v.kev && <b title="In CISA's Known Exploited Vulnerabilities catalog">Exploited</b>}
            </span>
            <small>{cveDetails(v)}</small>
          </Row>
        ))}
      </div>
    </Card>
  );
};

export default VulnerabilitiesCard;
