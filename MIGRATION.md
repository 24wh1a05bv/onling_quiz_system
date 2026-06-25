# Migration Summary: AWS Bedrock → DeepSeek API

## Changes Made

### 1. Dependencies Removed
- ❌ boto3 (AWS SDK)
- ❌ botocore
- ❌ s3transfer
- ❌ jmespath

### 2. Dependencies Added
- ✅ openai (DeepSeek API client)
- ✅ python-dotenv (Environment management)

### 3. Files Updated

#### `backend/requirements.txt`
```
fastapi>=0.115.0
uvicorn>=0.30.0
python-pptx>=0.6.23
openai>=1.0.0
python-multipart>=0.0.9
pydantic>=2.9.0
python-dotenv>=1.0.0
```

#### `backend/services/quiz_generator.py`
- Replaced `boto3.client('bedrock-runtime')` with `OpenAI()` client
- Changed base URL to `https://api.deepseek.com`
- Updated model from Claude 3 to `deepseek-chat`
- Simplified API call structure

#### `backend/main.py`
- Added `load_dotenv()` for environment variable loading

#### `backend/.env`
```
DEEPSEEK_API_KEY=your_deepseek_api_key_here
MAX_FILE_SIZE=52428800
ALLOWED_EXTENSIONS=.pptx
```

#### `SPEC.md`
- Updated AI/LLM section from AWS Bedrock to DeepSeek API
- Changed dependencies from boto3 to openai
- Updated integration details

#### `README.md`
- Removed AWS Account prerequisite
- Added DeepSeek API Key instructions
- Updated technology stack
- Modified configuration section
- Updated troubleshooting guide

## Why DeepSeek?

✅ **Free/Cheaper**: No AWS costs, generous free tier  
✅ **Easy Setup**: Just API key, no AWS account needed  
✅ **Simple Integration**: Uses OpenAI-compatible API  
✅ **Good Performance**: Comparable quality for MCQ generation  

## Getting Started

1. **Get API Key**: Visit https://platform.deepseek.com and create free account
2. **Update .env**: Add your API key to `backend/.env`
3. **Run Backend**: 
   ```bash
   cd backend
   source venv/bin/activate
   python main.py
   ```

## Installed Packages (Current)

```
fastapi==0.138.0
uvicorn==0.49.0
python-pptx==1.0.2
openai==2.44.0
python-multipart==0.0.32
pydantic==2.13.4
python-dotenv==1.2.2
```

## Next Steps

1. Get DeepSeek API key
2. Update `.env` file with your key
3. Install frontend dependencies: `cd frontend && npm install`
4. Test the application
