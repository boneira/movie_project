print('hello world')

for i in range(1, 11):
    print(i)

lista = [ 'maca', 'manga']

print(lista[1].replace('a', 'o'))

if 'banana' in lista:
    print('tem banana')
else:
    print('nao tem banana')

nome = 'henrique'
print(nome)

def funcaoSoma(a, b, **args):
    calculo = (a + b) * args
    print(calculo)

funcaoSoma(1, 5)
