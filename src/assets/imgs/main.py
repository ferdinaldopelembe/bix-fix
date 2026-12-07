import cv2

image = cv2.imread("./hero-bg.png")
image = cv2.GaussianBlur(image, (11, 11), 0)

cv2.imshow("Blur version", image)
cv2.waitKey(0)
cv2.destroyAllWindows()
