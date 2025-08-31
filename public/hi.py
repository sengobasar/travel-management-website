class MyContext:
    def __enter__(self):
        print("Entered")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Exited")
        return False  # Don't suppress exceptions
  with MyContext():
    print("Doing work")
 