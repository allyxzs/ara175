.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara175 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara175 demo

grafico:
	./bin/ara175 grafico > assets/grafico.svg

serve:
	./bin/ara175 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara175 grafico > /tmp/ara175-grafico-check.svg
	diff assets/grafico.svg /tmp/ara175-grafico-check.svg
	./bin/ara175 demo > /dev/null
	./bin/ara175 simular exemplo/campanha-exemplo.json > /dev/null

clean:
	rm -rf node_modules dist
