from django.urls import path
from . import views

app_name = 'demo_app'

urlpatterns = [
    # Web views (deprecated but kept for fallback)
    path('', views.HomeView.as_view(), name='home'),
    
    # API endpoints
    path('api/test/', views.api_test, name='api_test'),
    path('api/health/', views.api_health, name='api_health'),
    path('api/v1/categories/', views.APICategoryList.as_view(), name='api_category_list'),
    path('api/v1/categories/<int:pk>/', views.APICategoryDetail.as_view(), name='api_category_detail'),
    path('api/v1/products/', views.APIProductList.as_view(), name='api_product_list'),
    path('api/v1/products/<int:pk>/', views.APIProductDetail.as_view(), name='api_product_detail'),
    path('api/v1/blog-posts/', views.APIBlogPostList.as_view(), name='api_blog_post_list'),
    path('api/v1/blog-posts/<int:pk>/', views.APIBlogPostDetail.as_view(), name='api_blog_post_detail'),
]
