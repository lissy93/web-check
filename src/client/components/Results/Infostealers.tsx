import { Card, Note } from 'client/components/Form/Card';
import Row, { ListRow } from 'client/components/Form/Row';
import { fromFinding } from 'client/components/misc/Icon';
import { checkEmployees, checkUsers } from 'client/analysis/rules/infostealers';
import { formatNumber } from 'client/utils/format';

const InfostealersCard = (props: { data: any; title: string; actionButtons: any }): JSX.Element => {
  const {
    domain,
    employees,
    users,
    thirdParties,
    lastEmployee,
    lastUser,
    families = [],
  } = props.data;
  return (
    <Card heading={props.title} actionButtons={props.actionButtons}>
      <Row lbl="Domain" val={domain} />
      <Row
        lbl="Infected Employees"
        val={formatNumber(employees)}
        term="infostealer"
        {...fromFinding(checkEmployees(props.data))}
      />
      {lastEmployee && <Row lbl="Latest Infection" val={lastEmployee} />}
      <Row
        lbl="Infected Users"
        val={formatNumber(users)}
        term="infostealer"
        {...fromFinding(checkUsers(props.data))}
      />
      {lastUser && <Row lbl="Latest Infection" val={lastUser} />}
      <Row lbl="Third-party Logins" val={formatNumber(thirdParties)} />
      {families.length > 0 && <ListRow title="Common Stealers" list={families} />}
      <Note>
        Source:{' '}
        <a
          href={`https://www.hudsonrock.com/search/domain/${domain}?ref=web-check`}
          target="_blank"
          rel="noreferrer"
        >
          Hudson Rock
        </a>
      </Note>
    </Card>
  );
};

export default InfostealersCard;
