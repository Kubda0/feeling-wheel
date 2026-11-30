#!/usr/bin/env node
import { App } from 'aws-cdk-lib';
import { FeelingWheelStack } from '../lib/feeling-wheel-stack';

const app = new App();

new FeelingWheelStack(app, 'FeelingWheel', {
  // Account comes from the AWS credentials set when you run cdk.
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'us-west-2' },
  domainName: 'alunazee.org',
  subdomain: 'feelings',
});
