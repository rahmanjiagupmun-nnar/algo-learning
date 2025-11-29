from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    RegisterView,
    ActivateUserView,
    MyTokenObtainPairView,
    ApiRootView
)

from .views import ApiRootJsonView

urlpatterns = [
    path('', ApiRootView.as_view(), name='api-root'),  
    path('list/', ApiRootJsonView.as_view(), name='api-root-json'),
    path('register/', RegisterView.as_view(), name='register'),  
    path('activate/<str:email>/', ActivateUserView.as_view(), name='activate-user'),  
    path('login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),  # JWT login
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # Refresh token
]




