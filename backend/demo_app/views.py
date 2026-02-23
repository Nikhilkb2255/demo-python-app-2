from django.shortcuts import render
from django.http import JsonResponse
from django.views.generic import ListView, DetailView, TemplateView
from django.contrib.auth.models import User
from django.db.models import Q
import json

from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Category, Product, BlogPost
from .serializers import CategorySerializer, ProductSerializer, BlogPostSerializer, UserSerializer


class HomeView(TemplateView):
    template_name = 'demo_app/home.html'
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['recent_products'] = Product.objects.filter(is_active=True)[:6]
        context['recent_posts'] = BlogPost.objects.filter(is_published=True)[:3]
        context['categories'] = Category.objects.all()[:8]
        return context


# DRF API Views

class APICategoryList(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class APICategoryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class APIProductList(generics.ListCreateAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.all()
        category_id = self.request.query_params.get('category')
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(description__icontains=search)
            )
        return queryset

class APIProductDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class APIBlogPostList(generics.ListCreateAPIView):
    serializer_class = BlogPostSerializer

    def get_queryset(self):
        queryset = BlogPost.objects.filter(is_published=True)
        return queryset

class APIBlogPostDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer

@api_view(['GET'])
def api_test(request):
    """Simple API test endpoint"""
    return Response({
        'message': 'Django Demo App API is working!',
        'status': 'success',
        'data': {
            'products_count': Product.objects.count(),
            'categories_count': Category.objects.count(),
            'blog_posts_count': BlogPost.objects.count(),
        }
    })

@api_view(['GET'])
def api_health(request):
    """Health check endpoint"""
    try:
        # Test database connection
        Product.objects.count()
        return Response({
            'status': 'healthy',
            'database': 'connected',
            'message': 'All systems operational'
        })
    except Exception as e:
        return Response({
            'status': 'unhealthy',
            'database': 'disconnected',
            'error': str(e)
        }, status=status.HTTP_503_SERVICE_UNAVAILABLE)