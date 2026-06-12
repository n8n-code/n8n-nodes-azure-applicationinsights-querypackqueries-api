import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApplicationinsightsQuerypackqueriesApiApi implements ICredentialType {
        name = 'N8nDevAzureApplicationinsightsQuerypackqueriesApiApi';

        displayName = 'Azure Applicationinsights Querypackqueries API';

        icon: Icon = { light: 'file:../nodes/AzureApplicationinsightsQuerypackqueriesApi/azure-applicationinsights-querypackqueries-api.png', dark: 'file:../nodes/AzureApplicationinsightsQuerypackqueriesApi/azure-applicationinsights-querypackqueries-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Applicationinsights Querypackqueries API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
