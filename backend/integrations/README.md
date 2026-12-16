# Apply DMC membership protection to IA & BI Churn

The current website ZIP does not contain the IA_BI_Churn source code. Therefore this integration file is a deployment component, not an already-active protection on the Render application.

In the IA_BI_Churn FastAPI project:

1. Install `PyJWT`.
2. Copy `ia_bi_churn_auth.py` into the backend source tree.
3. Set the same `JWT_SECRET_KEY` environment variable in both Render services.
4. Import `require_ia_bi_user` into the application.
5. Add it as a dependency to each route that performs predictions or returns member-only information.

Example:

```python
from fastapi import Depends
from ia_bi_churn_auth import require_ia_bi_user

@app.post("/predict")
def predict(payload: PredictionInput, member=Depends(require_ia_bi_user)):
    # Existing prediction logic remains here.
    ...

@app.get("/dashboard/private")
def private_dashboard(member=Depends(require_ia_bi_user)):
    # Existing private dashboard logic remains here.
    ...
```

Apply the dependency to every sensitive route, not only the website link. A visitor can otherwise call the Render API directly without going through DMC.

The current IA & BI Churn public routes and their exact deployment configuration must be reviewed before applying this change. Test both allowed and denied requests before publishing.
