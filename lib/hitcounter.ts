import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import { TableViewer } from "cdk-dynamo-table-viewer";

export interface HitCounterProps {
  /** The function for which we want to count hits **/
  downstream: lambda.IFunction;
}

export class HitCounter extends Construct {
  // Allows accessing the counter Lambda function
  public readonly handler: lambda.Function;

  constructor(scope: Construct, id: string, props: HitCounterProps) {
    super(scope, id);

    // Create the DynamoDB table to store the hit counts
    const table = new dynamodb.Table(this, "Hits", {
      partitionKey: { name: "path", type: dynamodb.AttributeType.STRING },
    });

    // Create the Lambda function that will count hits
    this.handler = new lambda.Function(this, "HitCounterHandler", {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: "hitcounter.handler",
      code: lambda.Code.fromAsset("lambda"),
      environment: {
        DOWNSTREAM_FUNCTION_NAME: props.downstream.functionName,
        HITS_TABLE_NAME: table.tableName,
      },
    });

    table.grantReadWriteData(this.handler);
    props.downstream.grantInvoke(this.handler);

    // Optional: Add a DynamoDB table viewer for easier debugging
    new TableViewer(this, "HitsTableViewer", {
      title: "Hit Counter Table",
      table: table,
      sortBy: "path",
    });
  }
}
