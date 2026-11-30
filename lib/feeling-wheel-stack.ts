import { CfnOutput, Stack, StackProps } from 'aws-cdk-lib';
import * as amplify from 'aws-cdk-lib/aws-amplify';
import { Construct } from 'constructs';

export interface FeelingWheelStackProps extends StackProps {
  /** Route 53 hosted zone in this account, e.g. alunazee.org */
  domainName: string;
  /** Subdomain prefix, e.g. feelings -> feelings.alunazee.org */
  subdomain: string;
}

/**
 * Amplify Hosting app with no Git connection (manual deploy), one branch,
 * and a custom domain. Amplify creates the certificate and the Route 53
 * records itself because the hosted zone is in the same account.
 */
export class FeelingWheelStack extends Stack {
  constructor(scope: Construct, id: string, props: FeelingWheelStackProps) {
    super(scope, id, props);

    const app = new amplify.CfnApp(this, 'App', {
      name: 'feeling-wheel',
      platform: 'WEB',
    });

    const branch = new amplify.CfnBranch(this, 'MainBranch', {
      appId: app.attrAppId,
      branchName: 'main',
      stage: 'PRODUCTION',
    });

    new amplify.CfnDomain(this, 'Domain', {
      appId: app.attrAppId,
      domainName: props.domainName,
      enableAutoSubDomain: false,
      subDomainSettings: [{ prefix: props.subdomain, branchName: branch.attrBranchName }],
    });

    new CfnOutput(this, 'AppId', { value: app.attrAppId });
    new CfnOutput(this, 'Url', { value: `https://${props.subdomain}.${props.domainName}` });
    new CfnOutput(this, 'AmplifyUrl', { value: `https://main.${app.attrDefaultDomain}` });
  }
}
