
.PHONY: icons
icons:
	mkdir -p icons || true
	convert -background transparent icons/icon.svg -resize 16x16 icons/icon16.png
	convert -background transparent icons/icon.svg -resize 48x48 icons/icon48.png
	convert -background transparent icons/icon.svg -resize 128x128 icons/icon128.png
