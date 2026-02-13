import streamlit as st

# Baca HTML dengan encoding utf-8
html = open("index.html", encoding="utf-8").read()

# Render HTML
st.components.v1.html(html, height=1200, scrolling=True)