const DC = 'https://www.datacamp.com/completed/statement-of-accomplishment/track/'
const GC = 'https://www.skills.google/public_profiles/98b43a0a-a177-4b4f-889b-74e92c7cc21a/badges/'

export const CERTS: { issuer: string; items: [string, string][] }[] = [
  {
    issuer: 'DataCamp',
    items: [
      ['Data Scientist Associate (exam-based certification)', 'https://www.datacamp.com/certificate/DSA0014347509084'],
      ['Machine Learning Scientist track', DC + 'e00248d0915d24db80e9c11058f8ac9a6f6af6fb'],
      ['Data Science track', DC + 'b529fe9fb1f4ac2a3cf07060b4ccad77452e85ea'],
      ['Associate Data Engineer in Databricks track', DC + '18b085830e9abcbfdf65c3fee98383d2ee8da761'],
      ['Databricks Genie Fundamentals', DC + '4b77d8884995b6b15a9fa7e09298861760f4f0bd'],
      ['Machine Learning in Production', DC + '31f82cff98f8f33afca2068228bc5eed6a828bad'],
      ['Developing Applications with LangChain', DC + 'c65e410c593df9f43ef068884b1b39475ea61aa3'],
      ['Azure Fundamentals track (AZ-900 preparation)', DC + '8dbf951a526c71549241d4715f683740bbc74c3e'],
      ['AWS Cloud Practitioner track (CLF-C02 preparation)', DC + '6b1fd49f331d413b7390b960997156c68e0e4c06'],
    ],
  },
  {
    issuer: 'Google Cloud and Google DeepMind',
    items: [
      ['Build Your Own Small Language Model (DeepMind)', GC + '19695989'],
      ['Agent Fundamentals', GC + '21914940'],
      ['MLOps for Generative AI', GC + '13584902'],
      ['Inspect Rich Documents with Gemini and Multimodal RAG', GC + '13580335'],
      ['Vector Search and Embeddings', GC + '13575991'],
      ['Responsible AI: Privacy and Safety', GC + '13584879'],
      ['Responsible AI: Interpretability and Transparency', GC + '13584726'],
      ['Responsible AI: Fairness and Bias', GC + '13584559'],
      ['Introduction to Vertex AI Studio', GC + '13575161'],
      ['Create Image Captioning Models', GC + '13575145'],
      ['Transformer Models and BERT', GC + '13571291'],
      ['Encoder-Decoder Architecture', GC + '13571049'],
      ['Attention Mechanism', GC + '13570935'],
      ['Introduction to Image Generation', GC + '13570915'],
      ['Introduction to Generative AI', GC + '9715211'],
      ['Introduction to AI and Machine Learning on Google Cloud', GC + '7931353'],
    ],
  },
  {
    issuer: 'Udacity Nanodegrees',
    items: [
      ['Foundation of Generative AI', 'https://www.udacity.com/certificate/e/d46fe94e-b7bc-11ef-88cf-a726f734328b'],
      ['AWS Machine Learning Fundamentals', 'https://www.udacity.com/certificate/e/ed89c6ae-ee8f-11ed-95c2-4fabc2defb5a'],
      ['AI Programming with Python', 'https://www.udacity.com/certificate/e/3558c2b8-5a08-11ed-9283-138e7f809e36'],
    ],
  },
  {
    issuer: 'Coursera and Udemy',
    items: [
      ['Deep Learning Specialization (DeepLearning.AI)', 'https://coursera.org/share/05471d67dfc802fcc8cb8df3887cc889'],
      ['TensorFlow Developer (DeepLearning.AI)', 'https://coursera.org/share/ca7fd998d9bec0c31716bef7e5c67ff3'],
      ['Introduction to Robotics with Webots (CU Boulder)', 'https://coursera.org/share/921822f6e3be7fee1ed4acff09eaa9cf'],
      ['Google Data Analytics', 'https://coursera.org/share/52f6ea08c282d4481ea7a5ad3ab34d53'],
      ['Introduction to Front-End Development (Meta)', 'https://coursera.org/share/e7d3531c94d01ff17016adec67285610'],
      ['AI Builder: agents, voice agents and automations in n8n (Udemy)', 'https://www.udemy.com/certificate/UC-28eb964a-4dc7-48b7-86fd-6b001ee76726/'],
    ],
  },
]
