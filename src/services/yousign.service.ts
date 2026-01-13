// Service mocké pour l'intégration Yousign
// Préparé pour être remplacé par l'API réelle plus tard

export interface YousignDocument {
  id: string;
  name: string;
  status: 'pending' | 'signed' | 'refused';
  signerEmail: string;
  signerFirstName: string;
  signerLastName: string;
  createdAt: string;
  signedAt?: string;
}

export interface YousignWebhookPayload {
  event: 'document.signed' | 'document.refused' | 'document.pending';
  documentId: string;
  data: {
    clientId: string;
    rentalId: string;
    personalInfo?: {
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      address: string;
    };
    licenseInfo?: {
      number: string;
      date: string;
    };
    rentalInfo?: {
      startDate: string;
      endDate: string;
      deposit: number;
    };
  };
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const yousignService = {
  /**
   * Crée un document Yousign pour une location
   */
  createDocument: async (
    clientEmail: string,
    clientFirstName: string,
    clientLastName: string,
    _rentalId: string
  ): Promise<YousignDocument> => {
    await delay(500);
    
    // Simule la création d'un document Yousign
    const document: YousignDocument = {
      id: `doc_${Date.now()}`,
      name: `Contrat de location - ${clientFirstName} ${clientLastName}`,
      status: 'pending',
      signerEmail: clientEmail,
      signerFirstName: clientFirstName,
      signerLastName: clientLastName,
      createdAt: new Date().toISOString()
    };

    // Stocker le document (en production, ce serait dans la base de données)
    localStorage.setItem(`yousign_doc_${document.id}`, JSON.stringify(document));

    return document;
  },

  /**
   * Simule la réception d'un webhook Yousign
   * En production, cette fonction serait appelée par le backend lors de la réception du webhook
   */
  handleWebhook: async (payload: YousignWebhookPayload): Promise<void> => {
    await delay(300);
    
    console.log('Webhook Yousign reçu:', payload);
    
    // En production, ici on mettrait à jour la base de données
    // et on déclencherait les mises à jour nécessaires dans l'application
    
    // Pour le mock, on stocke simplement l'événement
    const webhookKey = `yousign_webhook_${payload.documentId}`;
    localStorage.setItem(webhookKey, JSON.stringify(payload));
  },

  /**
   * Simule le remplissage du formulaire Yousign par le client
   * En production, cette fonction serait appelée par le webhook Yousign
   */
  simulateFormSubmission: async (
    documentId: string,
    formData: YousignWebhookPayload['data']
  ): Promise<void> => {
    await delay(500);
    
    // Simule la soumission du formulaire
    const payload: YousignWebhookPayload = {
      event: 'document.signed',
      documentId,
      data: formData
    };

    // Déclencher le webhook
    await yousignService.handleWebhook(payload);
  },

  /**
   * Récupère le statut d'un document
   */
  getDocumentStatus: async (documentId: string): Promise<YousignDocument | null> => {
    await delay(200);
    const stored = localStorage.getItem(`yousign_doc_${documentId}`);
    if (!stored) return null;
    return JSON.parse(stored);
  }
};

