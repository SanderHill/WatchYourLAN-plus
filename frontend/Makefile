PUBLIC=../backend/internal/web/public

build:
	npm run build && \
	rm -rf $(PUBLIC)/assets $(PUBLIC)/index.html && \
	cp -r dist/assets dist/index.html $(PUBLIC)/

all: build
