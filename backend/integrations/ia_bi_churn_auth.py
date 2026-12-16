"""
Copy/adapt this dependency inside the IA_BI_Churn FastAPI application.
Set the SAME JWT_SECRET_KEY on the DMC membership API and the IA_BI_Churn
Render service. Add Depends(require_ia_bi_user) to prediction routes and
private dashboard/data routes.
"""
import os
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

DMC_JWT_SECRET = os.getenv("JWT_SECRET_KEY", "")
DMC_JWT_ISSUER = "dmc-for-you"
DMC_JWT_AUDIENCE = "dmc-members"
bearer = HTTPBearer(auto_error=False)


def require_ia_bi_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
):
    if not credentials or len(DMC_JWT_SECRET) < 32:
        raise HTTPException(status_code=401, detail="DMC member authentication required.")
    try:
        claims = jwt.decode(
            credentials.credentials,
            DMC_JWT_SECRET,
            algorithms=["HS256"],
            issuer=DMC_JWT_ISSUER,
            audience=DMC_JWT_AUDIENCE,
        )
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired DMC access token.")
    if claims.get("role") == "admin":
        return claims
    if claims.get("role") != "member" or claims.get("account_type") != "ia_bi_user":
        raise HTTPException(status_code=403, detail="An approved IA & BI user account is required.")
    return claims
