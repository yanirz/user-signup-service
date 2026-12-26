import sys
from PIL import Image


def thumbnail(source, target):
    with Image.open(source) as image:
        image.thumbnail((200, 200))
        image.save(target, "PNG")


if __name__ == "__main__":
    thumbnail(sys.argv[1], sys.argv[2])
